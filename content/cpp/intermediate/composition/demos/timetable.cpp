#include <iostream>
#include <string>
#include <vector>

// Every departure must be later than the one before.
class Timetable {
public:
    bool add(const std::string& time) {
        if (!times_.empty() && time <= times_.back()) {
            return false;
        }
        times_.push_back(time);
        return true;
    }
    std::size_t size() const { return times_.size(); }
    std::string first() const { return times_.empty() ? "none" : times_.front(); }

private:
    std::vector<std::string> times_;
};

int main() {
    Timetable t;
    t.add("08:00");
    t.add("09:30");
    std::cout << (t.add("07:15") ? "added" : "refused") << "\n";
    std::cout << t.size() << " departures, first: " << t.first() << "\n";
    return 0;
}
