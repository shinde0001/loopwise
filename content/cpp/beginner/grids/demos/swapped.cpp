#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> guests = {{12, 30, 28}, {8, 35, 31}};
    int car = 1;
    int hour = 2;
    std::cout << guests.at(hour).at(car) << "\n";
    return 0;
}
