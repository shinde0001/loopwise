#include <iostream>

int main() {
    int calm = 0;
    auto note = [=](int w) {
        if (w < 45) {
            calm++;
        }
    };
    note(30);
    std::cout << calm << "\n";
    return 0;
}
