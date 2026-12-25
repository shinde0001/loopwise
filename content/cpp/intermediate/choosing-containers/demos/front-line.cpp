#include <iostream>
#include <vector>

int main() {
    std::vector<int> line;
    for (int ticket = 1; ticket <= 20000; ticket++) {
        line.push_back(ticket);
    }
    int boarded = 0;
    while (!line.empty()) {
        line.erase(line.begin());
        boarded++;
    }
    std::cout << boarded << " guests boarded\n";
    return 0;
}
