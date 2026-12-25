#include <iostream>
#include <vector>

int main() {
    std::vector<int> readings;
    int total = 0;
    int count = static_cast<int>(readings.size());
    std::cout << "average: " << total / count << "\n";
    return 0;
}
