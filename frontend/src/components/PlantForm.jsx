function PlantForm({
  addPlant,
  plantName,
  setPlantName,
  plantType,
  setPlantType,
  watering,
  setWatering,
  sunlight,
  setSunlight,
  plantImage,
  handlePlantImageChange,
  description,
  setDescription,
  setPage
}) {
  return (
    <div className="bg-light min-vh-100">

      {/* HEADER */}
      <section className="container pt-5">

        <div className="d-flex justify-content-between align-items-end gap-3">

          <div>

            <span className="text-success fw-semibold">
              PLANT COLLECTION
            </span>

            <h1 className="display-5 fw-bold mt-2 mb-2">
              Add a new plant.
            </h1>

            <p className="text-secondary mb-0">
              Tell us a little about your plant.
            </p>

          </div>

          <button
            type="button"
            className="btn btn-outline-success"
            onClick={() => setPage("plants")}
          >
            ← My Plants
          </button>

        </div>

      </section>

      {/* FORM */}
      <section className="container py-4 pb-5">

        <div className="row justify-content-center">

          <div className="col-12 col-lg-9">

            <div className="bg-white rounded-5 shadow-sm p-4 p-md-5">

              <form onSubmit={addPlant}>

                {/* BASIC INFO */}
                <div className="mb-4">

                  <h2 className="h4 fw-bold mb-1">
                    Plant Information
                  </h2>

                  <p className="text-secondary small">
                    Add the basic details about your plant.
                  </p>

                </div>

                <div className="row g-4 mb-4">

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Plant Name *
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="e.g. Monstera"
                      value={plantName}
                      onChange={(e) =>
                        setPlantName(e.target.value)
                      }
                    />

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Plant Type *
                    </label>

                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="e.g. Indoor Plant"
                      value={plantType}
                      onChange={(e) =>
                        setPlantType(e.target.value)
                      }
                    />

                  </div>

                </div>

                {/* CARE */}
                <div className="border-top pt-4 mb-4">

                  <h2 className="h4 fw-bold mb-1">
                    Care Information
                  </h2>

                  <p className="text-secondary small">
                    Tell us how your plant should be cared for.
                  </p>

                </div>

                <div className="row g-4 mb-4">

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Watering *
                    </label>

                    <select
                      className="form-select form-select-lg"
                      value={watering}
                      onChange={(e) =>
                        setWatering(e.target.value)
                      }
                    >

                      <option value="">
                        Select frequency
                      </option>

                      <option>
                        Every 2 days
                      </option>

                      <option>
                        Every 5 days
                      </option>

                      <option>
                        Every 7 days
                      </option>

                      <option>
                        Every 14 days
                      </option>

                    </select>

                  </div>

                  <div className="col-md-6">

                    <label className="form-label fw-semibold">
                      Sunlight *
                    </label>

                    <select
                      className="form-select form-select-lg"
                      value={sunlight}
                      onChange={(e) =>
                        setSunlight(e.target.value)
                      }
                    >

                      <option value="">
                        Select sunlight
                      </option>

                      <option>
                        Low Light
                      </option>

                      <option>
                        Bright Indirect
                      </option>

                      <option>
                        Direct Sunlight
                      </option>

                      <option>
                        Partial Sun
                      </option>

                    </select>

                  </div>

                </div>

                {/* IMAGE */}
                <div className="border-top pt-4 mb-4">

                  <h2 className="h4 fw-bold mb-1">
                    Plant Photo
                  </h2>

                  <p className="text-secondary small">
                    Add a photo so you can easily recognize
                    your plant.
                  </p>

                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handlePlantImageChange}
                  />

                  {plantImage && (

                    <div className="mt-4">

                      <div
                        className="rounded-4 overflow-hidden bg-success-subtle"
                        style={{
                          maxWidth: "420px",
                          height: "280px"
                        }}
                      >

                        <img
                          src={
                            plantImage.startsWith("/uploads/")
                              ? `http://localhost:5000${plantImage}`
                              : plantImage
                          }
                          alt="Selected plant"
                          className="w-100 h-100"
                          style={{
                            objectFit: "cover"
                          }}
                        />

                      </div>

                    </div>

                  )}

                </div>

                {/* DESCRIPTION */}
                <div className="border-top pt-4 mb-4">

                  <label className="form-label fw-semibold">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Write a short description..."
                    value={description}
                    onChange={(e) =>
                      setDescription(e.target.value)
                    }
                  />

                </div>

                {/* BUTTONS */}
                <div className="border-top pt-4 d-flex flex-column flex-sm-row justify-content-end gap-2">

                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-lg px-4"
                    onClick={() => setPage("plants")}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success btn-lg px-4"
                  >
                    Save Plant →
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default PlantForm;