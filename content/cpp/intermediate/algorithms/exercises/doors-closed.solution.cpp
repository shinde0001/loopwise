#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> doors;
    int d = 0;
    while (std::cin >> d) {
        doors.push_back(d);
    }
    auto open = std::find_if(doors.begin(), doors.end(), [](int x) { return x == 0; });
    if (open == doors.end()) {
        std::cout << "ready\n";
    } else {
        std::cout << "door open in cabin " << open - doors.begin() + 1 << "\n";
    }
    return 0;
}
