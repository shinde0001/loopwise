#include <iostream>
#include <queue>
#include <string>
#include <vector>

struct Repair {
    int urgency = 0;
    std::string what;
};

struct LessUrgent {
    bool operator()(const Repair& a, const Repair& b) const {
        if (a.urgency != b.urgency) {
            return a.urgency < b.urgency;
        }
        return a.what > b.what;
    }
};

int main() {
    std::priority_queue<Repair, std::vector<Repair>, LessUrgent> repairs;
    Repair r;
    while (std::cin >> r.urgency >> r.what) {
        repairs.push(r);
    }
    while (!repairs.empty()) {
        std::cout << repairs.top().urgency << " " << repairs.top().what << "\n";
        repairs.pop();
    }
    return 0;
}
