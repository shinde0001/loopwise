#include <iostream>
#include <queue>
#include <string>
#include <vector>

struct Call {
    int minute = 0;
    std::string from;
};

struct LaterFirst {
    bool operator()(const Call& a, const Call& b) const {
        return a.minute > b.minute;
    }
};

int main() {
    std::priority_queue<Call, std::vector<Call>, LaterFirst> calls;
    calls.push(Call{615, "Summit"});
    calls.push(Call{602, "Lake"});
    calls.push(Call{630, "Valley"});
    while (!calls.empty()) {
        std::cout << calls.top().minute << " " << calls.top().from << "\n";
        calls.pop();
    }
    return 0;
}
