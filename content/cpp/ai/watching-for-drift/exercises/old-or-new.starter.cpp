#include <iomanip>
#include <iostream>

struct Line {
    float weight;
    float bias;
};

float squared_error(const Line& m, float x, float y) {
    float error = m.weight * x + m.bias - y;
    return error * error;
}

int main() {
    Line old_model = {0, 0};
    Line fresh = {0, 0};
    std::cin >> old_model.weight >> old_model.bias >> fresh.weight >> fresh.bias;
    float old_sum = 0;
    float new_sum = 0;
    int n = 0;
    float x = 0;
    float y = 0;
    while (std::cin >> x >> y) {
        old_sum += squared_error(old_model, x, y);
        new_sum += 0;  // Not finished: the new model is never measured.
        ++n;
    }
    if (n == 0) {
        std::cout << "no days, keep the old model\n";
        return 0;
    }
    float old_loss = old_sum / static_cast<float>(n);
    float new_loss = new_sum / static_cast<float>(n);
    std::cout << std::fixed << std::setprecision(2) << "old " << old_loss << ", new " << new_loss << ": "
              << (new_loss < old_loss ? "use the new model" : "keep the old model") << "\n";
    return 0;
}
