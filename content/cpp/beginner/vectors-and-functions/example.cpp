#include <iostream>
#include <vector>

int total(const std::vector<int>& loads) {
    int sum = 0;
    for (int load : loads) { sum += load; }
    return sum;
}

void addRide(std::vector<int>& loads, int load) {
    loads.push_back(load);
}

int main() {
    std::vector<int> car1 = {540, 320};
    std::vector<int> car2 = {610};
    addRide(car1, 480);
    std::cout << "Car 1: " << total(car1) << "\n";
    std::cout << "Car 2: " << total(car2) << "\n";
    return 0;
}
