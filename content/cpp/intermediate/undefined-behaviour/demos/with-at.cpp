#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> readings = {35, 62, 18};
    std::size_t last = readings.size();
    try {
        int value = readings.at(last);
        std::cout << "last hour: " << value << "\n";
    } catch (const std::out_of_range&) {
        std::cout << "no reading at position " << last << "\n";
    }
    return 0;
}
