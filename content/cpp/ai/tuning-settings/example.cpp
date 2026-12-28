#include <iomanip>
#include <iostream>
#include <limits>
#include <vector>

struct Day {
    float x;
    float y;
};

struct Line {
    float weight;
    float bias;
};

const std::vector<Day> train_days = {{1, 3.4f}, {2, 4.7f}, {3, 7.3f}, {4, 8.8f}};
const std::vector<Day> validation_days = {{1.5f, 4.1f}, {3.5f, 7.9f}};
const std::vector<Day> test_days = {{2.5f, 6.2f}, {4.5f, 9.8f}};

float loss(Line m, const std::vector<Day>& days) {
    float sum = 0;
    for (const Day& d : days) {
        float error = m.weight * d.x + m.bias - d.y;
        sum += error * error;
    }
    return sum / static_cast<float>(days.size());
}

Line fit(float rate, int epochs) {
    Line m{0, 0};
    float n = static_cast<float>(train_days.size());
    for (int e = 0; e < epochs; ++e) {
        float slope_w = 0;
        float slope_b = 0;
        for (const Day& d : train_days) {
            float error = m.weight * d.x + m.bias - d.y;
            slope_w += 2 * error * d.x / n;
            slope_b += 2 * error / n;
        }
        m.weight -= rate * slope_w;
        m.bias -= rate * slope_b;
    }
    return m;
}

int main() {
    const std::vector<float> rates = {0.001f, 0.01f, 0.1f, 0.2f};
    const std::vector<int> epochs = {20, 200};
    Line best{0, 0};
    float best_loss = std::numeric_limits<float>::infinity();
    std::cout << std::fixed << std::setprecision(3);
    for (float rate : rates) {
        for (int e : epochs) {
            Line m = fit(rate, e);
            float v = loss(m, validation_days);
            std::cout << "rate " << rate << ", " << std::setw(3) << e << " epochs: validation loss ";
            if (v < 1000) {
                std::cout << v << "\n";
            } else {
                std::cout << "too large\n";
            }
            if (v < best_loss) {
                best_loss = v;
                best = m;
            }
        }
    }
    std::cout << std::setprecision(2);
    std::cout << "chosen: p = " << best.weight << " * x + " << best.bias << "\n";
    std::cout << std::setprecision(3);
    std::cout << "test loss, once: " << loss(best, test_days) << "\n";
    return 0;
}
