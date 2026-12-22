#include <iostream>
#include <utility>

int main() {
    int valley = 0;
    int summit = 5;

    valley += 4;
    valley += 3;
    ++valley;
    --summit;

    std::swap(valley, summit);
    std::cout << "Valley: " << valley << "\n";
    std::cout << "Summit: " << summit << "\n";
    return 0;
}
