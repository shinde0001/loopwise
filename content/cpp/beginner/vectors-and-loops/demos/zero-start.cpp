#include <iostream>
#include <vector>

int main() {
    std::vector<int> degrees = {-12, -5, -9};
    int highest = 0;
    for (int d : degrees) {
        if (d > highest) { highest = d; }
    }
    std::cout << "Highest: " << highest << "\n";
    return 0;
}
