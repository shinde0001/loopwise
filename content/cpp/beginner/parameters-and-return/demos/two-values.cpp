#include <iostream>
#include <string>

void show_departure(std::string place, int minutes) {
    std::cout << place << " in " << minutes << " min\n";
}

int main() {
    show_departure("Summit", 5);
    show_departure("Valley", 12);
    return 0;
}
