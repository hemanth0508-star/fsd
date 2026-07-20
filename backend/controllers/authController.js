import { UserModel } from '../models/userModel.js';

export const authController = {
  checkAuth(req, res) {
    if (req.session && req.session.user) {
      return res.json({ 
        loggedIn: true, 
        user: req.session.user 
      });
    }
    
    return res.status(401).json({ 
      loggedIn: false, 
      message: 'Not authenticated' 
    });
  },

  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
      }

      const user = await UserModel.findByUsername(username);

      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      req.session.user = {
        username: user.username,
        name: user.name
      };

      return res.json({
        message: 'Successfully logged in',
        user: req.session.user
      });
    } catch (error) {
      console.error('Login controller error:', error);
      return res.status(500).json({ message: 'Internal server error during login' });
    }
  },

  async register(req, res) {
    try {
      const { username, password, name } = req.body;

      if (!username || !password || !name) {
        return res.status(400).json({ message: 'All fields (name, username, password) are required' });
      }

      const existingUser = await UserModel.findByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: 'Username is already taken' });
      }

      const newUser = await UserModel.create({ name, username, password });

      req.session.user = {
        username: newUser.username,
        name: newUser.name
      };

      return res.status(201).json({
        message: 'Successfully registered and logged in',
        user: req.session.user
      });
    } catch (error) {
      console.error('Registration controller error:', error);
      return res.status(500).json({ message: 'Internal server error during registration' });
    }
  },

  logout(req, res) {
    if (!req.session) {
      return res.json({ message: 'No active session found' });
    }

    req.session.destroy(err => {
      if (err) {
        return res.status(500).json({ message: 'Could not log out. Please try again.' });
      }

      res.clearCookie('connect.sid');
      return res.json({ message: 'Successfully logged out' });
    });
  }
};
