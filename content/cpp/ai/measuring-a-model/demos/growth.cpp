#include <iostream>
#include <vector>

int main() {
    // A model 64 -> W -> W -> 2. What happens when W doubles?
    for (std::size_t w : {16, 32, 64, 128}) {
        std::vector<std::size_t> sizes{64, w, w, 2};
        std::size_t parameters = 0;
        for (std::size_t k = 1; k < sizes.size(); ++k) {
            parameters += sizes[k - 1] * sizes[k] + sizes[k];
        }
        std::cout << "width " << w << ": " << parameters << " parameters\n";
    }
    return 0;
}
