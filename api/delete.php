<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE' && $_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$id = isset($input['id']) ? (int)$input['id'] : (isset($_GET['id']) ? (int)$_GET['id'] : 0);

if ($id < 1) {
    respond(['success' => false, 'message' => 'Invalid student ID'], 400);
}

try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    respond(['success' => true, 'message' => 'Student deleted successfully']);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to delete student'], 500);
}