package practice.tasks;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class TaskService {
    private final List<Task> tasks = List.of(
        new Task(1, "Inspect vehicle", false),
        new Task(2, "Check radio", true),
        new Task(3, "Update roster", false)
    );

    public List<Task> findAll() {
        return tasks;
    }
}
