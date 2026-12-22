#include <iostream>

int main() {
    int valley = 12;
    int summit = 5;
    int* p = &valley;
    std::cout << *p << "\n";
    *p = 20;
    p = &summit;
    *p = 6;
    std::cout << valley << " " << summit << "\n";
    return 0;
}
