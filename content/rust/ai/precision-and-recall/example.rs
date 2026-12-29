struct Counts {
    right_alarms: u32,
    false_alarms: u32,
    missed: u32,
}

fn test(booked: &[f64], y: &[u8], threshold: f64) -> Counts {
    let mut c = Counts { right_alarms: 0, false_alarms: 0, missed: 0 };
    for (&b, &label) in booked.iter().zip(y) {
        let alarm = b > threshold;
        if alarm && label == 1 {
            c.right_alarms += 1;
        } else if alarm {
            c.false_alarms += 1;
        } else if label == 1 {
            c.missed += 1;
        }
    }
    c
}

fn main() {
    let booked = [
        69.0, 70.0, 71.0, 70.0, 73.0, 76.0, 78.0, 81.0, 84.0, 70.0, 72.0, 75.0, 79.0, 87.0, 92.0,
        69.0,
    ];
    let y = [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0];
    for threshold in [74.5, 80.5, 85.5] {
        let c = test(&booked, &y, threshold);
        let alarms = c.right_alarms + c.false_alarms;
        let full = c.right_alarms + c.missed;
        let precision = c.right_alarms as f64 / alarms as f64;
        let recall = c.right_alarms as f64 / full as f64;
        println!(
            "above {:.1}: {} alarms, precision {:.2}, recall {:.2}",
            threshold, alarms, precision, recall
        );
    }
}
