#include <iostream>

int main() {
    int left = 0;
    int right = 0;
    std::cin >> left >> right;

    int* p = &left;
    // Let p point to the larger number. Then take 1 away through p.

    std::cout << left << " " << right << "\n";
    return 0;
}
