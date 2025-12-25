const User = require('../models/User');
const Post = require('../models/Post');
const TeamMember = require('../models/TeamMember');

const seedData = async () => {
  try {
    console.log('🌱 Starting to seed database...');

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@5dollarclub.com' });
    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@5dollarclub.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Admin user created');
    }

    // Create sample team members
    const teamCount = await TeamMember.countDocuments();
    if (teamCount === 0) {
      const teamMembers = [
        {
          name: 'Alex Carter',
          role: 'Lead Technician',
          bio: 'Expert in Windows and Mac troubleshooting with 10+ years experience.',
          order: 1,
          socialLinks: {
            linkedin: 'https://linkedin.com/in/alexcarter',
            twitter: 'https://twitter.com/alexcarter',
          },
        },
        {
          name: 'Jordan Lee',
          role: 'Support Specialist',
          bio: 'Specializes in network issues and software installation.',
          order: 2,
          socialLinks: {
            linkedin: 'https://linkedin.com/in/jordanlee',
            github: 'https://github.com/jordanlee',
          },
        },
        {
          name: 'Taylor Morgan',
          role: 'Customer Success',
          bio: 'Ensures every customer gets the help they need quickly and efficiently.',
          order: 3,
          socialLinks: {
            linkedin: 'https://linkedin.com/in/taylormorgan',
          },
        },
      ];

      await TeamMember.insertMany(teamMembers);
      console.log('✅ Team members created');
    }

    // Create sample posts
    const postCount = await Post.countDocuments();
    if (postCount === 0) {
      const admin = await User.findOne({ email: 'admin@5dollarclub.com' });
      
      const posts = [
        {
          title: '5 Quick Fixes for a Slow PC',
          excerpt: 'Simple steps to speed up your computer in minutes.',
          content: `
            <h2>Is your computer running slower than usual?</h2>
            <p>Here are 5 quick fixes that can dramatically improve your PC's performance:</p>
            
            <h3>1. Restart Your Computer</h3>
            <p>Sometimes the simplest solution is the most effective. A restart clears temporary files and refreshes system processes.</p>
            
            <h3>2. Close Unnecessary Programs</h3>
            <p>Open Task Manager (Ctrl+Shift+Esc) and close programs you're not using. Look for high CPU or memory usage.</p>
            
            <h3>3. Clear Temporary Files</h3>
            <p>Use Disk Cleanup or run "cleanmgr" in the Run dialog to remove temporary files and free up space.</p>
            
            <h3>4. Update Your Software</h3>
            <p>Keep Windows and your drivers updated. Outdated software can cause performance issues.</p>
            
            <h3>5. Check for Malware</h3>
            <p>Run a full antivirus scan to ensure your system isn't infected with malware.</p>
            
            <p>If these steps don't resolve your issues, our expert technicians are here to help!</p>
          `,
          author: admin._id,
          tags: ['Windows', 'Performance', 'Troubleshooting'],
          isPublished: true,
          isPopular: true,
          coverImage: 'https://picsum.photos/seed/pc1/800/400',
        },
        {
          title: 'How to Stay Safe Online',
          excerpt: 'Practical tips for browsing safely and avoiding scams.',
          content: `
            <h2>Protect Yourself Online</h2>
            <p>Internet safety is crucial in today's digital world. Here are essential tips:</p>
            
            <h3>Use Strong Passwords</h3>
            <p>Create unique, complex passwords for each account. Consider using a password manager.</p>
            
            <h3>Enable Two-Factor Authentication</h3>
            <p>Add an extra layer of security to your important accounts.</p>
            
            <h3>Be Wary of Phishing Emails</h3>
            <p>Don't click on suspicious links or download attachments from unknown senders.</p>
            
            <h3>Keep Software Updated</h3>
            <p>Regular updates patch security vulnerabilities.</p>
            
            <h3>Use a VPN on Public Wi-Fi</h3>
            <p>Protect your data when using public internet connections.</p>
          `,
          author: admin._id,
          tags: ['Security', 'Privacy', 'Tips'],
          isPublished: true,
          isPopular: true,
          coverImage: 'https://picsum.photos/seed/security/800/400',
        },
        {
          title: 'Troubleshooting Wi-Fi Issues',
          excerpt: 'Diagnose and fix common Wi-Fi connectivity problems.',
          content: `
            <h2>Wi-Fi Not Working? Let's Fix It!</h2>
            <p>Follow these steps to resolve common Wi-Fi connectivity issues:</p>
            
            <h3>1. Check Your Connection</h3>
            <p>Ensure your device is connected to the correct network and the Wi-Fi is enabled.</p>
            
            <h3>2. Restart Your Router</h3>
            <p>Unplug your router for 30 seconds, then plug it back in. Wait for all lights to return to normal.</p>
            
            <h3>3. Move Closer to the Router</h3>
            <p>Physical distance and obstacles can weaken your signal.</p>
            
            <h3>4. Check for Interference</h3>
            <p>Other devices like microwaves and baby monitors can interfere with Wi-Fi signals.</p>
            
            <h3>5. Update Network Drivers</h3>
            <p>Outdated drivers can cause connectivity issues.</p>
          `,
          author: admin._id,
          tags: ['Wi-Fi', 'Network', 'Troubleshooting'],
          isPublished: true,
          isPopular: false,
          coverImage: 'https://picsum.photos/seed/wifi/800/400',
        },
      ];

      await Post.insertMany(posts);
      console.log('✅ Sample posts created');
    }

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

module.exports = seedData;
