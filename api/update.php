<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT' && $_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();

$id = isset($input['id']) ? (int)$input['id'] : 0;
$name = isset($input['name']) ? trim($input['name']) : '';
$course = isset($input['course']) ? trim($input['course']) : '';
$year_level = isset($input['year_level']) ? (int)$input['year_level'] : 0;

if ($id < 1 || $name === '' || $course === '' || $year_level < 1 || $year_level > 5) {
    respond(['success' => false, 'message' => 'Invalid input. ID, name, and course are required. Year level must be between 1 and 5.'], 400);
}

try {
    $stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
    $stmt->execute([$name, $course, $year_level, $id]);

    if ($stmt->rowCount() === 0) {
        $checkStmt = $pdo->prepare('SELECT id FROM students WHERE id = ?');
        $checkStmt->execute([$id]);
        if (!$checkStmt->fetch()) {
            respond(['success' => false, 'message' => 'Student not found'], 404);
        }
    }

    respond(['success' => true, 'message' => 'Student updated successfully']);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to update student'], 500);
}