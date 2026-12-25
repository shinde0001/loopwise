#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> doors;
    int d = 0;
    while (std::cin >> d) {
        doors.push_back(d);
    }
    // 1 means closed, 0 means open.
    std::cout << "ready\n";
    return 0;
}
