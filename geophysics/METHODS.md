# GroundSurf Studio 0.12.0 Preview 3.4

## Reviewed ERT boundaries

Open the synthetic project. In Explorer, choose **Processed ERT meshes**, select a mesh and choose **Interpret ERT boundary**. Pick original informed faces in an orthographic view. Switch projection if separate faces overlap. Sky, unmapped space and NoData in the declared resistivity field cannot contribute a pick. The canvas marks controls individually. A drawn connection is shown only when its two controls share one original triangle or one display triangle of a quad. The link respects the actual 3D face. It does not bridge a fold or gap.

Name the feature, record your reasoning and, if appropriate, associate it with an existing saved horizon and declare vertical uncertainty in metres. Review the interpretation before keeping it. Each control is saved with the cell ID, face, barycentric location and original XYZ. The boundary, mesh and resistivity are different objects. No control is recorded as a borehole observation. Each new interpretation creates an immutable first revision. A separate interpretation can be retained as another hypothesis.

## Compare

Rebuild the saved reference horizon, then expand **Reviewed geophysical constraints** and choose the interpretation. At supported XY locations Studio reports interpreted elevation minus the piecewise-linear reference elevation. Borehole comparisons use the nearest unique reviewed control within the offset you specify and the original contacts underpinning the selected reference. The result gives the offset and signed difference. A control on the far side of the corridor does not become an observation. Results outside the reference footprint or a hole in it are marked unsupported.

Two distinct ERT interpretations can be compared when the feature, horizon association, projected metric frame and vertical datum match. Studio examines transverse plan-view intersections between adjacent controls on the same original face. It compares elevations using the corresponding positions on those actual 3D segments. Collinear overlap and unsupported cross-face segments produce no tie. Duplicate shared endpoints are collapsed only when their discrepancies agree. Existing calibrated images, rectangular profiles and seismic retain their prior interpretation workflows. The new ERT constraint book does not promote or convert image, seismic, GPR, MASW or refraction picks. Native time remains in time.

## Separate alternative

Choose **Prepare separate alternative horizon**, name the hypothesis and explicitly select and review one control. The control must lie strictly inside one existing supported reference triangle and away from every borehole XY. The method subdivides that triangle into three linear faces sharing the selected XYZ. The alternative equals the reference on the original triangle boundary and everywhere outside that triangle. This preserves reference edges and direct borehole anchors. The method uses one point irrespective of how many vertices were picked, so sampling density does not multiply influence. There is no statistical weighting, automatic neighbour inference, body reconstruction or calibrated uncertainty distribution.

The project retains the reference model, the alternative patch, the independent control and the difference at that control. Use **Show alternative patch with reference in 3D** to review them side by side in the same scene. On reopening, explicitly rebuild the reference. The displayed patch requires the exact source identity, compatible frame and matching reference fingerprint. If those dependencies change or are missing, the project retains the historical result for inspection and blocks its current overlay. Original model definitions and observations are never overwritten by the alternative.

## Formats and verification

Portable project ZIP v9 adds a checked `interpretations/reviewed-geophysical.json` record. Earlier ZIP versions remain readable. ERT project files without new interpretations retain v8 behaviour. v9 validates identity, geometry, SHA-256, bounds (60 interpretations, 64 controls each, 20 alternatives, 512 KiB) and live dependencies. Keep a previous-format copy when exchanging with applications that predate v9. The original source files are separately checksummed using the existing archive architecture.

The analytical example uses four boreholes, a horizontal 10 m reference and a reviewed 14 m interior control. It demonstrates a separate +4 m alternative, agreement at a control at 10 m, conflicts, a bent ERT mesh, invalid reference frames and missing or stale geophysical inputs. The previous Preview 3.3 ERT fixture exercises a -4 m alternative through the interface. These figures are synthetic and do not establish geological validation for the Otemma inversion.

The new engine is typed and deterministic. Manual review and a separate affirmative decision control creation. No ERT actions are registered with the assistant. The future structured adapter should use immutable project, mesh, interpretation and reference identities with an explicit approval record and call the same handlers used by the GUI. No new runtime or mandatory scientific dependency was added. Existing ParaView exchange and geostatistical workflows remain available.

This stage covers ERT-local comparisons and a single-control local alternative. Common constraint import from the other geophysical formats, arbitrary cross-face tracing, whole-model thickness and body-volume comparisons, structural scenario integration and assistant execution require further validation. No field case is offered as geological ground truth.
