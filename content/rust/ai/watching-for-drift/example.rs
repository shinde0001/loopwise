const DAYS: usize = 5;
const WEEKS: usize = 5;
const LIMIT: f32 = 1.0;

const TRAINING: [f32; DAYS] = [250.0, 220.0, 280.0, 240.0, 260.0];
const WEEKLY: [[f32; DAYS]; WEEKS] = [
    [255.0, 235.0, 270.0, 245.0, 250.0],
    [240.0, 262.0, 248.0, 271.0, 229.0],
    [268.0, 259.0, 281.0, 262.0, 270.0],
    [290.0, 284.0, 301.0, 279.0, 296.0],
    [305.0, 311.0, 298.0, 316.0, 310.0],
];
const NOT_SURE: [u32; WEEKS] = [3, 5, 6, 14, 19];

fn mean(values: &[f32]) -> f32 {
    values.iter().sum::<f32>() / values.len() as f32
}

fn spread(values: &[f32]) -> f32 {
    let m = mean(values);
    let sum: f32 = values.iter().map(|v| (v - m) * (v - m)).sum();
    (sum / values.len() as f32).sqrt()
}

fn main() {
    let usual = mean(&TRAINING);
    let usual_spread = spread(&TRAINING);
    let usual_not_sure = 4;
    let mut in_a_row = 0;
    println!("training: mean {:.0}, spread {:.0}, not sure {} of 100", usual, usual_spread, usual_not_sure);
    for (w, week) in WEEKLY.iter().enumerate() {
        let moved = (mean(week) - usual).abs() / usual_spread;
        let strange = moved > LIMIT || NOT_SURE[w] > 2 * usual_not_sure;
        in_a_row = if strange { in_a_row + 1 } else { 0 };
        let note = if in_a_row >= 2 {
            "  ALARM"
        } else if strange {
            "  strange"
        } else {
            ""
        };
        println!("week {}: mean {:.0}, moved {:.2}, not sure {:2}{}", w + 1, mean(week), moved, NOT_SURE[w], note);
    }
}
