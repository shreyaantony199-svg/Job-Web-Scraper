import { readData, writeData } from '../utils/db.js';

export async function getProfile(req, res, next) {
  try {
    const profiles = readData('profile.json', []);
    let profile = profiles.find(p => p.userId === req.user.id);

    if (!profile) {
      const users = readData('users.json', []);
      const user = users.find(u => u.id === req.user.id) || {};
      const firstName = user.firstName || (user.name ? user.name.split(' ')[0] : 'Shreya');
      const lastName = user.lastName || (user.name ? user.name.split(' ').slice(1).join(' ') : 'Antony');

      profile = {
        userId: req.user.id,
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        email: user.email || req.user.email,
        phone: '+91 98765 43210',
        location: 'Mumbai',
        headline: 'AI & Full-Stack Developer',
        skills: ['Python', 'React', 'Node.js', 'Machine Learning', 'SQL'],
        experienceLevel: '1–3 years'
      };
      profiles.push(profile);
      writeData('profile.json', profiles);
    }

    return res.status(200).json({
      success: true,
      data: profile
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const {
      firstName,
      lastName,
      phone,
      location,
      headline,
      skills,
      experienceLevel
    } = req.body;

    const profiles = readData('profile.json', []);
    let index = profiles.findIndex(p => p.userId === req.user.id);

    const safeFirstName = firstName !== undefined ? firstName.trim() : (profiles[index]?.firstName || '');
    const safeLastName = lastName !== undefined ? lastName.trim() : (profiles[index]?.lastName || '');
    const safeName = `${safeFirstName} ${safeLastName}`.trim();

    if (index === -1) {
      profiles.push({
        userId: req.user.id,
        firstName: safeFirstName,
        lastName: safeLastName,
        name: safeName,
        email: req.user.email,
        phone: phone || '',
        location: location || 'Mumbai',
        headline: headline || '',
        skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : []),
        experienceLevel: experienceLevel || '1–3 years'
      });
      index = profiles.length - 1;
    } else {
      profiles[index] = {
        ...profiles[index],
        firstName: safeFirstName,
        lastName: safeLastName,
        name: safeName || profiles[index].name,
        phone: phone !== undefined ? phone : profiles[index].phone,
        location: location !== undefined ? location : profiles[index].location,
        headline: headline !== undefined ? headline : profiles[index].headline,
        skills: Array.isArray(skills)
          ? skills
          : (typeof skills === 'string' ? skills.split(',').map(s => s.trim()).filter(Boolean) : profiles[index].skills),
        experienceLevel: experienceLevel !== undefined ? experienceLevel : profiles[index].experienceLevel,
        updatedAt: new Date().toISOString()
      };
    }

    writeData('profile.json', profiles);

    // Also sync users.json name if changed
    if (safeName) {
      const users = readData('users.json', []);
      const uIndex = users.findIndex(u => u.id === req.user.id);
      if (uIndex !== -1) {
        users[uIndex].firstName = safeFirstName;
        users[uIndex].lastName = safeLastName;
        users[uIndex].name = safeName;
        writeData('users.json', users);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      data: profiles[index]
    });
  } catch (error) {
    next(error);
  }
}
