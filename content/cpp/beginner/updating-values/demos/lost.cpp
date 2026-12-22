#include <iostream>

int main() {
    int valley = 8;
    int summit = 3;
    valley = summit;
    summit = valley;
    std::cout << valley << " and " << summit << "\n";
    return 0;
}
