#include <iostream>

int main() {
    int valley = 8;
    int summit = 3;
    int spare = valley;
    valley = summit;
    summit = spare;
    std::cout << valley << " and " << summit << "\n";
    return 0;
}
