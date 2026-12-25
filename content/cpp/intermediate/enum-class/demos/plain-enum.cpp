#include <iostream>

enum Mode { stopped, slow, normal };
enum Door { open, closed, slow };

int main() {
    Mode m = slow;
    std::cout << m << "\n";
    return 0;
}
