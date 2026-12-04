<?php

require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();

$id = isset($input['id']) ? (int)$input['id'] : 0;
$name = isset($input['name']) ? trim($input['name']) : '';
$course = isset($input['course']) ? trim($input['course']) : '';
$year_level = isset($input['year_level']) ? (int)$input['year_level'] : 0;

if ($id <= 0) {
    respond(['success' => false, 'message' => 'Invalid student ID'], 400);
}

if (empty($name) || empty($course)) {
    respond(['success' => false, 'message' => 'Name and course are required'], 400);
}

if ($year_level < 1 || $year_level > 5) {
    respond(['success' => false, 'message' => 'Year level must be between 1 and 5'], 400);
}

try {
    $checkStmt = $pdo->prepare('SELECT id FROM students WHERE id = ?');
    $checkStmt->execute([$id]);
    
    if (!$checkStmt->fetch()) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    $stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
    $stmt->execute([$name, $course, $year_level, $id]);

    respond(['success' => true, 'message' => 'Student updated successfully']);

} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error: ' . $e->getMessage()], 500);
}