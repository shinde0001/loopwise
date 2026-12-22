#include <iostream>
#include <string>

int main() {
    std::string locked = "yes ";
    std::cout << "[" << locked << "]" << "\n";
    locked = "Yes";
    std::cout << "[" << locked << "]" << "\n";

    return 0;
}
