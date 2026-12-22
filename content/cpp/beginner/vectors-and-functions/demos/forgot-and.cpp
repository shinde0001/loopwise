#include <iostream>
#include <vector>

void addRide(std::vector<int> loads, int load) {
    loads.push_back(load);
}

int main() {
    std::vector<int> day = {540, 320};
    addRide(day, 610);
    std::cout << "Rides: " << day.size() << "\n";
    return 0;
}
