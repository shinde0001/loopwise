#include <iostream>

int main() {
    int meter = 2'147'483'647;
    std::cout << meter << "\n";
    meter = meter + 1;
    std::cout << meter << "\n";

    return 0;
}
