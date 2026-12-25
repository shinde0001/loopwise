#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {35, 52, 40};
    std::cout << "Morning report\n";
    for (int w : winds) {
        std::cout << w << " km/h\n";
    }
    return 0;
}
