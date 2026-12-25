#include <iostream>
#include <list>

int main() {
    std::list<int> line = {101, 102, 103};
    for (auto it = line.begin(); it != line.end(); ++it) {
        std::cout << "Ticket " << *it << "\n";
    }
    auto second = line.begin();
    ++second;
    *second = 200;
    std::cout << "Second: " << *second << "\n";
    std::cout << "First: " << *line.begin() << "\n";
    return 0;
}
