#include <iostream>

int main() {
    int left = 0;
    int right = 0;
    std::cin >> left >> right;

    int* p = &left;
    if (right > left) {
        p = &right;
    }
    *p = *p - 1;

    std::cout << left << " " << right << "\n";
    return 0;
}
