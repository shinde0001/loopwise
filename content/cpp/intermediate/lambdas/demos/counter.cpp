#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {38, 52, 41, 67, 45};
    int calm = 0;
    auto note = [&calm](int w) {
        if (w < 45) {
            calm++;
        }
    };
    for (int w : winds) {
        note(w);
    }
    std::cout << calm << " calm readings\n";
    return 0;
}
