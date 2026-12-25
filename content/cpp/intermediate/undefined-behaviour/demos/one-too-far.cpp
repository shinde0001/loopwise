#include <iostream>
#include <vector>

int main() {
    std::vector<int> readings = {35, 62, 18};
    std::size_t last = readings.size();
    std::cout << "last hour: " << readings[last] << "\n";
    return 0;
}
