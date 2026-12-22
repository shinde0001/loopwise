#include <iostream>

int main() {
    int load = 0;
    std::cin >> load;

    std::cout << std::boolalpha;
    std::cout << "Too heavy: " << (load > 2400) << "\n";
    std::cout << "Exactly full: " << (load == 2400) << "\n";

    return 0;
}
