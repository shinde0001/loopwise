#include <fstream>
#include <iostream>

int main() {
    std::ifstream in("nigth.txt");
    int wind = 0;
    int count = 0;
    while (in >> wind) {
        count++;
    }
    std::cout << count << " readings\n";
    return 0;
}
