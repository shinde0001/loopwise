#include <iostream>
#include <list>

int main() {
    std::list<int> line;
    int ticket = 0;
    while (std::cin >> ticket) {
        line.push_back(ticket);
    }
    // Walk with an iterator, and print the 1st, 3rd, 5th ... ticket.
    return 0;
}
