#include <iostream>
#include <queue>
#include <string>
#include <vector>

struct Repair {
    int urgency = 0;
    std::string what;
};

int main() {
    std::vector<Repair> repairs;
    Repair r;
    while (std::cin >> r.urgency >> r.what) {
        repairs.push_back(r);
    }
    for (const Repair& x : repairs) {
        std::cout << x.urgency << " " << x.what << "\n";
    }
    return 0;
}
