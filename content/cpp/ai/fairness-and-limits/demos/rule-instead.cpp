#include <iostream>

// A booking form holds the number of people in two boxes. No model is needed to compare them.
bool boxes_agree(int first, int second) {
    return first == second && first > 0;
}

int main() {
    std::cout << "6 and 6: " << (boxes_agree(6, 6) ? "book it" : "ask the visitor") << "\n";
    std::cout << "6 and 9: " << (boxes_agree(6, 9) ? "book it" : "ask the visitor") << "\n";
    return 0;
}
