#include <iostream>
#include <string>
#include <vector>

// Every departure must be later than the one before.
class Timetable : public std::vector<std::string> {
public:
    bool add(const std::string& time) {
        if (!empty() && time <= back()) {
            return false;
        }
        push_back(time);
        return true;
    }
};

int main() {
    Timetable t;
    t.add("08:00");
    t.add("09:30");
    t.push_back("07:15");   // comes from std::vector, and checks nothing
    std::cout << "first: " << t.front() << ", last: " << t.back() << "\n";
    return 0;
}
