#include <iostream>
#include <queue>
#include <string>

struct Repair {
    int urgency = 0;
    std::string what;
    bool operator<(const Repair& other) const {
        return urgency < other.urgency;
    }
};

int main() {
    std::priority_queue<Repair> repairs;
    repairs.push(Repair{2, "door sticks"});
    repairs.push(Repair{9, "brake sensor dead"});
    repairs.push(Repair{5, "cable worn"});
    std::cout << "Most urgent: " << repairs.top().what << "\n";
    repairs.push(Repair{7, "heater broken"});
    while (!repairs.empty()) {
        std::cout << repairs.top().urgency << " " << repairs.top().what << "\n";
        repairs.pop();
    }
    return 0;
}
