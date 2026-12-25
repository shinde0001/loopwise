#include <iostream>
#include <vector>

int main() {
    std::vector<int> readings = {35};
    const int& first = readings[0];
    readings.push_back(62);
    std::cout << "first: " << first << "\n";
    return 0;
}
