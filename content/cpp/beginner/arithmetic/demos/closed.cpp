#include <iostream>

int main() {
    int minutes = 135;
    int hours = minutes / 60;
    int rest = minutes % 60;
    std::cout << hours << " h " << rest << " min\n";
    return 0;
}
