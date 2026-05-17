import pickle
import numpy as np
import pandas as pd

with open('model.plk', 'rb') as f:
    assets = pickle.load(f)
    model = assets['model']
    scaler = assets['scaler']

df = pd.read_csv('Crop_recommendation.csv')

print("=" * 80)
print("CROP PREDICTION MODEL TEST RESULTS")
print("=" * 80)

correct = 0
incorrect = 0
test_results = []

for crop in sorted(df['label'].unique()):
    crop_data = df[df['label'] == crop]
    
    n_mean = crop_data['N'].mean()
    p_mean = crop_data['P'].mean()
    k_mean = crop_data['K'].mean()
    temp_mean = crop_data['temperature'].mean()
    hum_mean = crop_data['humidity'].mean()
    ph_mean = crop_data['ph'].mean()
    rain_mean = crop_data['rainfall'].mean()
    
    X = np.array([[n_mean, p_mean, k_mean, temp_mean, hum_mean, ph_mean, rain_mean]])
    X_scaled = scaler.transform(X)
    prediction = model.predict(X_scaled)[0]
    
    status = "PASS" if prediction.lower() == crop.lower() else "FAIL"
    if status == "PASS":
        correct += 1
    else:
        incorrect += 1
    
    test_results.append({
        'crop': crop,
        'expected': crop,
        'predicted': prediction,
        'status': status,
        'values': (n_mean, p_mean, k_mean, temp_mean, hum_mean, ph_mean, rain_mean)
    })

for i, result in enumerate(test_results, 1):
    status_symbol = "[PASS]" if result['status'] == "PASS" else "[FAIL]"
    mismatch = " MISMATCH!" if result['status'] == "FAIL" else ""
    print(f"{i:2}. {result['expected']:15} -> {result['predicted']:15} {status_symbol}{mismatch}")

print("=" * 80)
print(f"RESULTS: {correct}/23 correct ({round(correct/23*100, 1)}%)")
if incorrect == 0:
    print("ALL TESTS PASSED!")
else:
    print(f"WARNING: {incorrect} test(s) failed")
print("=" * 80)

print("\nACCURATE TEST DATA FOR MANUAL TESTING:")
print("-" * 80)
print(f"{'Crop':15} | {'N':>6} | {'P':>6} | {'K':>6} | {'Temp':>6} | {'Hum':>6} | {'pH':>6} | {'Rain':>6}")
print("-" * 80)
for result in test_results:
    v = result['values']
    print(f"{result['expected']:15} | {v[0]:6.1f} | {v[1]:6.1f} | {v[2]:6.1f} | {v[3]:6.1f} | {v[4]:6.1f} | {v[5]:6.1f} | {v[6]:6.1f}")
print("-" * 80)
