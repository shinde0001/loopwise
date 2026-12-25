#include <iostream>
#include <list>

int main() {
    std::list<int> line = {101, 102, 103};
    for (std::size_t i = 0; i < line.size(); i++) {
        std::cout << line[i] << "\n";
    }
    return 0;
}
