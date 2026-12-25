#include <iostream>
#include <queue>
#include <string>
#include <vector>

struct Guest {
    int priority = 0;
    int arrived = 0;
    std::string name;
};

struct ServeLater {
    bool operator()(const Guest& a, const Guest& b) const {
        if (a.priority != b.priority) {
            return a.priority < b.priority;
        }
        return a.arrived > b.arrived;
    }
};

int main() {
    std::priority_queue<Guest, std::vector<Guest>, ServeLater> waiting;
    int arrived = 0;
    std::string command;
    while (std::cin >> command) {
        if (command == "add") {
            Guest g;
            std::cin >> g.name >> g.priority;
            g.arrived = arrived;
            ++arrived;
            waiting.push(g);
        } else if (command == "next") {
            if (waiting.empty()) {
                std::cout << "nobody waiting\n";
            } else {
                std::cout << "next: " << waiting.top().name << "\n";
                waiting.pop();
            }
        }
    }
    return 0;
}
