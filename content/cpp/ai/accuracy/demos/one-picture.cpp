#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    std::vector<int> sizes{5, 10, 100, 1000};
    std::cout << std::fixed << std::setprecision(1);
    for (int size : sizes) {
        std::cout << std::setw(4) << size << " test pictures: one more mistake costs " << 100.0f / size << " points\n";
    }
    return 0;
}
