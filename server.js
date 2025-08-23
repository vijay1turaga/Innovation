import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/faculty-research', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


const publicationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  journal: { type: String, required: true },
  year: { type: Number, required: true },
  sciIndexed: { type: Boolean, default: false },

  scopusIndexed: { type: Boolean, default: false },
  volume: { type: String, default: '' },
  pages: { type: String, default: '' },
  doi: { type: String, default: '' },
  citations: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const patentSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  inventors: [{ type: String, required: true }],
  type: { type: String, required: true },
  applicationNumber: { type: String, required: true },
  status: { type: String, required: true },
  filedDate: { type: String, required: true },
  grantDate: { type: String },
  applicant: { type: String, required: true },
  collaborator: { type: String },
  techTransferred: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const commercializationSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  technology: { type: String, required: true },
  linkedPatent: { type: String },
  licensee: { type: String, required: true },
  yearOfLicensing: { type: Number, required: true },
  revenueGenerated: { type: Number, required: true },
  type: { type: String, required: true },
  status: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  googleScholarLink: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Create models
const Publication = mongoose.model('Publication', publicationSchema);
const Patent = mongoose.model('Patent', patentSchema);
const Commercialization = mongoose.model('Commercialization', commercializationSchema);
const User = mongoose.model('User', userSchema);

// Routes

// Publications routes
app.get('/api/publications/:userId', async (req, res) => {
  try {
    const publications = await Publication.find({ userId: req.params.userId });
    res.json(publications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/publications', async (req, res) => {
  try {
    const publication = new Publication(req.body);
    await publication.save();
    res.json(publication);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/publications/:id', async (req, res) => {
  try {
    const publication = await Publication.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(publication);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/publications/:id', async (req, res) => {
  try {
    await Publication.findByIdAndDelete(req.params.id);
    res.json({ message: 'Publication deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Patents routes
app.get('/api/patents/:userId', async (req, res) => {
  try {
    const patents = await Patent.find({ userId: req.params.userId });
    res.json(patents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/patents', async (req, res) => {
  try {
    const patent = new Patent(req.body);
    await patent.save();
    res.json(patent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/patents/:id', async (req, res) => {
  try {
    const patent = await Patent.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(patent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/patents/:id', async (req, res) => {
  try {
    await Patent.findByIdAndDelete(req.params.id);
    res.json({ message: 'Patent deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Commercialization routes
app.get('/api/commercializations/:userId', async (req, res) => {
  try {
    const commercializations = await Commercialization.find({ userId: req.params.userId });
    res.json(commercializations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/commercializations', async (req, res) => {
  try {
    const commercialization = new Commercialization(req.body);
    await commercialization.save();
    res.json(commercialization);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/commercializations/:id', async (req, res) => {
  try {
    const commercialization = await Commercialization.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(commercialization);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/commercializations/:id', async (req, res) => {
  try {
    await Commercialization.findByIdAndDelete(req.params.id);
    res.json({ message: 'Commercialization record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// User routes
app.post('/api/users', async (req, res) => {
  console.log("Received signup request", req.body);
  try {
   const { name, email, password } = req.body;

   // Hash the password
   const hashedPassword = await bcrypt.hash(password, 10);

   const user = new User({
     name,
     email,
     password: hashedPassword, // Store the hashed password
   });
    await user.save();
    console.log("User created successfully:", user);
    res.status(201).json(user);
   } catch (error) {

     console.error("req.body:",req.body);
     console.error("Error creating user:", error);
     console.error("message:",error.message)
     console.error("stack:",error.stack)

     res.status(500).json({
       message: 'Failed to create user',
       error: error.message
     });
   }
});


app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users for login verification
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

   const user = await User.findOne({ email });

    if (user && await bcrypt.compare(password, user.password)) {


    if (user) {
      res.json({
        success: true,
        user: {
          name: user.name,
          email: user.email,
          id: user._id
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
    console.error("req.body:",req.body);
    console.error("Error creating user:", error);
    console.error("message:",error.message)
    console.error("stack:",error.stack)

    res.status(500).json({ 
      message: 'Failed to create user', 
      error: error.message 
    });
  }
});


app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users for login verification
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

   const user = await User.findOne({ email });

    if (user && await bcrypt.compare(password, user.password)) {


    if (user) {
      res.json({
        success: true,
        user: {
          name: user.name,
          email: user.email,
          id: user._id 
        } 
      });
    } else {
      res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
