import java.util.*;

// ==========================================
// TIER 1: DATA ACCESS LAYER (DAO / Storage)
// ==========================================
class StudentEntity {
    private int id;
    private String name;
    private String department;

    public StudentEntity(int id, String name, String department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public String getDepartment() { return department; }

    @Override
    public String toString() {
        return "Student[ID=" + id + ", Name='" + name + "', Dept='" + department + "']";
    }
}

class StudentDAO {
    private static Map<Integer, StudentEntity> database = new HashMap<>();

    public boolean insert(StudentEntity student) {
        if (database.containsKey(student.getId())) return false;
        database.put(student.getId(), student);
        return true;
    }

    public StudentEntity findById(int id) {
        return database.get(id);
    }

    public List<StudentEntity> findAll() {
        return new ArrayList<>(database.values());
    }
}

// ==========================================
// TIER 2: BUSINESS LOGIC LAYER (Service)
// ==========================================
class StudentService {
    private StudentDAO studentDAO = new StudentDAO();

    public String registerStudent(int id, String name, String department) {
        // Business validation rules
        if (id <= 0) return "Error: Student ID must be a positive integer.";
        if (name == null || name.trim().isEmpty()) return "Error: Name cannot be blank.";
        if (department == null || department.trim().isEmpty()) return "Error: Department cannot be blank.";

        boolean success = studentDAO.insert(new StudentEntity(id, name.trim(), department.trim()));
        return success ? "Success: Student registered successfully." : "Error: Student with ID already exists.";
    }

    public String getStudentDetails(int id) {
        StudentEntity student = studentDAO.findById(id);
        return (student != null) ? "Record Found: " + student : "Error: Student with ID " + id + " not found.";
    }

    public List<StudentEntity> getAllStudents() {
        return studentDAO.findAll();
    }
}

// ==========================================
// TIER 3: PRESENTATION LAYER (UI / Console)
// ==========================================
public class ThreeTierApplication {
    public static void main(String[] args) {
        StudentService service = new StudentService();
        Scanner scanner = new Scanner(System.in);

        System.out.println("=== 3-Tier Enterprise Student Management System ===");

        // Simulating UI interactions
        System.out.println(service.registerStudent(101, "Alice Johnson", "Computer Science"));
        System.out.println(service.registerStudent(102, "Bob Smith", "Information Technology"));
        System.out.println(service.registerStudent(-5, "Invalid User", "CS")); // Validation test
        System.out.println(service.registerStudent(101, "Duplicate Alice", "CS")); // Duplicate test

        System.out.println("\n--- Querying Records ---");
        System.out.println(service.getStudentDetails(101));
        System.out.println(service.getStudentDetails(999));

        System.out.println("\n--- All Registered Students ---");
        for (StudentEntity s : service.getAllStudents()) {
            System.out.println(" -> " + s);
        }
    }
}
