#include <iostream>
#include <string>

void announce(const std::string& place, int minutes = 5) {
    std::cout << "To " << place << " in " << minutes << " min\n";
}

int main() {
    announce("Summit");
    announce("Valley", 12);
    return 0;
}
