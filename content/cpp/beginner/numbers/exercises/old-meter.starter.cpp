#include <iostream>

int main() {
    int turns = 2'147'483'000;
    turns = turns + 900;
    std::cout << "Turns: " << turns << "\n";

    return 0;
}
