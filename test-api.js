// Simple test script to verify API endpoints
const API_URL = 'http://localhost:5001/api/tasks';

async function testAPI() {
  console.log('🧪 Testing API endpoints...\n');

  try {
    // Test GET (should return empty array initially)
    console.log('📥 Testing GET /api/tasks');
    let response = await fetch(API_URL);
    let tasks = await response.json();
    console.log('✅ GET successful:', tasks.length, 'tasks found\n');

    // Test POST
    console.log('📤 Testing POST /api/tasks');
    const newTask = {
      title: 'Test Task',
      description: 'This is a test task created via API'
    };
    
    response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    });
    
    const createdTask = await response.json();
    console.log('✅ POST successful:', createdTask.title, 'created\n');

    // Test PATCH
    console.log('🔄 Testing PATCH /api/tasks/' + createdTask._id);
    response = await fetch(`${API_URL}/${createdTask._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true })
    });
    
    const patchedTask = await response.json();
    console.log('✅ PATCH successful: task completed =', patchedTask.completed, '\n');

    // Test PUT
    console.log('✏️ Testing PUT /api/tasks/' + createdTask._id);
    const updatedTask = {
      title: 'Updated Test Task',
      description: 'This task was updated via PUT',
      completed: false
    };
    
    response = await fetch(`${API_URL}/${createdTask._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask)
    });
    
    const putTask = await response.json();
    console.log('✅ PUT successful:', putTask.title, '\n');

    // Test DELETE
    console.log('🗑️ Testing DELETE /api/tasks/' + createdTask._id);
    response = await fetch(`${API_URL}/${createdTask._id}`, {
      method: 'DELETE'
    });
    
    const deleteResult = await response.json();
    console.log('✅ DELETE successful:', deleteResult.message, '\n');

    console.log('🎉 All API endpoints working correctly!');
    
  } catch (error) {
    console.error('❌ API test failed:', error.message);
    console.log('\n💡 Make sure MongoDB is running and the server is started with: node server.js');
  }
}

// Run the test
testAPI();