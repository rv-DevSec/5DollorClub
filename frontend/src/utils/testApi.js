// Simple API test utility
import apiService from '../services/api';

export const testApiConnection = async () => {
  try {
    console.log('Testing API connection...');
    
    // Test health endpoint
    const health = await apiService.healthCheck();
    console.log('✅ Health check passed:', health);
    
    // Test posts endpoint
    const posts = await apiService.getPosts({ isPublished: true });
    console.log('✅ Posts fetched:', posts.data.length, 'posts');
    
    // Test team endpoint
    const team = await apiService.getTeamMembers();
    console.log('✅ Team members fetched:', team.data.length, 'members');
    
    // Test popular posts
    const popular = await apiService.getPopularPosts();
    console.log('✅ Popular posts fetched:', popular.data.length, 'posts');
    
    console.log('🎉 All API tests passed!');
    return true;
  } catch (error) {
    console.error('❌ API test failed:', error);
    return false;
  }
};

// Auto-run test when imported
if (typeof window !== 'undefined') {
  testApiConnection();
}
